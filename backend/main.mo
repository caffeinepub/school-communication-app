import Array "mo:core/Array";
import Text "mo:core/Text";
import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Principal "mo:core/Principal";

import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";


actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("अनधिकृत: केवल उपयोगकर्ता प्रोफाइल एक्सेस कर सकते हैं");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("अनधिकृत: केवल आप अपनी प्रोफाइल देख सकते हैं");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("अनधिकृत: केवल उपयोगकर्ता प्रोफाइल सहेज सकते हैं");
    };
    userProfiles.add(caller, profile);
  };

  // Data Types
  type MessageType = {
    #regular;
    #important;
  };

  type SchoolClass = Text;

  type Message = {
    id : Nat;
    title : Text;
    content : Text;
    timestamp : Int;
    schoolClass : SchoolClass;
    messageType : MessageType;
  };

  type NewMessage = {
    title : Text;
    content : Text;
    schoolClass : SchoolClass;
    messageType : MessageType;
  };

  // State variables
  let messages = Map.empty<Nat, Message>();
  var nextMessageId : Nat = 1;

  var schoolClasses : List.List<SchoolClass> = List.fromArray([
    "नर्सरी",
    "एलकेजी 1",
    "यूकेजी 1",
    "कक्षा 1",
    "कक्षा 2",
    "कक्षा 3",
    "कक्षा 4",
    "कक्षा 5",
    "कक्षा 6",
    "कक्षा 7",
    "कक्षा 8",
    "कक्षा 9",
    "कक्षा 10",
  ]);

  // Helper Functions
  func compareMessages(msg1 : Message, msg2 : Message) : Order.Order {
    Int.compare(msg2.timestamp, msg1.timestamp);
  };

  // Public Query Methods (Parent Interface - No authentication required)
  public query func getMessagesByClass(className : SchoolClass) : async [Message] {
    let filtered = messages.values().toArray().filter(
      func(msg : Message) : Bool { msg.schoolClass == className }
    );
    filtered.sort<Message>(compareMessages);
  };

  public query func getAllClasses() : async [SchoolClass] {
    schoolClasses.toArray();
  };

  public query func getMessageCountByClass(className : SchoolClass) : async Nat {
    let filtered = messages.values().toArray().filter(
      func(msg : Message) : Bool { msg.schoolClass == className }
    );
    filtered.size();
  };

  public query func getAllMessages() : async [Message] {
    let allMessages = messages.values().toArray();
    allMessages.sort<Message>(compareMessages);
  };

  public query func getImportantMessagesByClass(className : SchoolClass) : async [Message] {
    let filtered = messages.values().toArray().filter(
      func(msg : Message) : Bool {
        msg.schoolClass == className and msg.messageType == #important
      }
    );
    filtered.sort<Message>(compareMessages);
  };

  // Important Notices Query (Filtered)
  public query func getImportantNoticesByClass(className : SchoolClass) : async [Message] {
    let filtered = messages.values().toArray().filter(
      func(msg : Message) : Bool {
        msg.schoolClass == className and msg.messageType == #important
      }
    );
    filtered.sort<Message>(compareMessages);
  };

  // Admin Methods (Requires Authorization)
  public shared ({ caller }) func postMessage(newMsg : NewMessage) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("अनधिकृत: केवल प्रशासक संदेश पोस्ट कर सकते हैं");
    };
    let msg : Message = {
      id = nextMessageId;
      title = newMsg.title;
      content = newMsg.content;
      timestamp = Time.now();
      schoolClass = newMsg.schoolClass;
      messageType = newMsg.messageType;
    };
    messages.add(nextMessageId, msg);
    nextMessageId += 1;
    msg.id;
  };

  public shared ({ caller }) func editMessage(messageId : Nat, updatedMsg : NewMessage) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("अनधिकृत: केवल प्रशासक संदेश संपादित कर सकते हैं");
    };
    switch (messages.get(messageId)) {
      case (null) { Runtime.trap("संदेश नहीं मिला") };
      case (?_) {
        let editedMsg : Message = {
          id = messageId;
          title = updatedMsg.title;
          content = updatedMsg.content;
          timestamp = Time.now();
          schoolClass = updatedMsg.schoolClass;
          messageType = updatedMsg.messageType;
        };
        messages.add(messageId, editedMsg);
      };
    };
  };

  public shared ({ caller }) func deleteMessage(messageId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("अनधिकृत: केवल प्रशासक संदेश हटा सकते हैं");
    };
    switch (messages.get(messageId)) {
      case (null) { Runtime.trap("संदेश नहीं मिला") };
      case (?_) {
        messages.remove(messageId);
      };
    };
  };

  public shared ({ caller }) func addClass(newClass : SchoolClass) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("अनधिकृत: केवल प्रशासक कक्षा जोड़ सकते हैं");
    };
    let classArray = schoolClasses.toArray();
    let existing = classArray.find(func(c : SchoolClass) : Bool { c == newClass });
    switch (existing) {
      case (?_) { Runtime.trap("कक्षा पहले से मौजूद है") };
      case (null) {
        schoolClasses.add(newClass);
      };
    };
  };
};
